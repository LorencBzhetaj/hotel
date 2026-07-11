import axiosInstance from "../../services/axiosInstance";

const roomImageService = {
  getImages: async (roomId) => {
    try {
      const response = await axiosInstance.get(`/roomimage/get-images/${roomId}`);
      const data = response.data;
      return {
        success: data.success ?? data.Success,
        images: data.images ?? data.Images ?? [],
        message: data.message ?? data.Message,
      };
    } catch (err) {
      console.error("Error fetching room images", err);
      throw err;
    }
  },

  addImage: async (roomId, imageUrl) => {
    try {
      const response = await axiosInstance.post("/roomimage/add-image", { roomId, imageUrl });
      const data = response.data;
      return { success: data.success ?? data.Success, message: data.message ?? data.Message };
    } catch (err) {
      console.error("Error adding room image", err);
      throw err;
    }
  },

  deleteImage: async (imageId) => {
    try {
      const response = await axiosInstance.delete(`/roomimage/delete-image/${imageId}`);
      const data = response.data;
      return { success: data.success ?? data.Success, message: data.message ?? data.Message };
    } catch (err) {
      console.error("Error deleting room image", err);
      throw err;
    }
  },
};

export default roomImageService;
