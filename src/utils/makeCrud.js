const normalizeTitle = (title = "") =>
  title.trim().toLocaleLowerCase();

function makeCrud({
  list,
  setList,
  normalize,
  addRemote,
  updateRemote,
  deleteRemote,
  listPage,
  detailPage,
  setPage,
  setSelected,
  setEditing,
}) {
  return {
    async add(item) {
      const duplicate = list.some(
        (current) =>
          normalizeTitle(current.title) ===
          normalizeTitle(item.title),
      );

      if (duplicate) {
        return {
          success: false,
          message: "這部作品已經收藏過了",
        };
      }

      try {
        const savedItem = await addRemote(item);
        const value = normalize(savedItem);

        setList((current) => [...current, value]);
        setEditing(null);
        setPage(listPage);

        return { success: true };
      } catch (error) {
        console.error(error);

        return {
          success: false,
          message: "同步到雲端失敗",
        };
      }
    },

    async update(id, item) {
      const duplicate = list.some(
        (current) =>
          current.id !== id &&
          normalizeTitle(current.title) ===
            normalizeTitle(item.title),
      );

      if (duplicate) {
        return {
          success: false,
          message: "這部作品已經收藏過了",
        };
      }

      try {
        const savedItem = await updateRemote({
          ...item,
          id,
        });

        const value = normalize(savedItem);

        setList((current) =>
          current.map((entry) =>
            entry.id === id ? value : entry,
          ),
        );

        setSelected(value.id);
        setEditing(null);
        setPage(detailPage);

        return { success: true };
      } catch (error) {
        console.error(error);

        return {
          success: false,
          message: "更新雲端失敗",
        };
      }
    },

    async delete(id) {
      try {
        await deleteRemote(id);

        setList((current) =>
          current.filter((entry) => entry.id !== id),
        );

        setSelected(null);
        setEditing(null);
        setPage(listPage);

        return { success: true };
      } catch (error) {
        console.error(error);

        return {
          success: false,
          message: "刪除雲端資料失敗",
        };
      }
    },
  };
}

export default makeCrud;