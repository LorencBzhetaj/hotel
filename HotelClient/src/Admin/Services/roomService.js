import axiosInstance, { bustCache } from "../../services/axiosInstance";

const roomService = {
  getRooms: async () => {
    try {
      const { data } = await axiosInstance.get("/room/get-rooms");
      return {
        success: data.Success ?? data.success,
        rooms:   data.Rooms   ?? data.rooms   ?? [],
        message: data.Message ?? data.message ?? "",
      };
    } catch (err) {
      console.error("getRooms:", err);
      throw err;
    }
  },

  // Fetch a single room by ID — avoids loading all rooms just to find one
  getRoomById: async (roomId) => {
    try {
      const { data } = await axiosInstance.get(`/room/get-room/${roomId}`);
      return {
        success: data.Success ?? data.success,
        room:    data.Room    ?? data.room    ?? null,
        message: data.Message ?? data.message ?? "",
      };
    } catch (err) {
      // 404 is a valid "not found" — don't throw, return failure
      if (err.response?.status === 404) return { success: false, room: null, message: "Room not found." };
      console.error("getRoomById:", err);
      throw err;
    }
  },

  addRoom: async (roomData) => {
    try {
      const { data } = await axiosInstance.post("/room/create-room", {
        name:          roomData.name,
        description:   roomData.description   || "",
        roomType:      roomData.roomType       || "",
        pricePerNight: Number(roomData.pricePerNight) || 0,
        maxGuests:     Number(roomData.maxGuests)     || 1,
        imageUrl:      roomData.imageUrl       || "",
        isAvailable:   roomData.isAvailable    ?? true,
      });
      bustCache("/room/");
      return { success: data.Success ?? data.success, message: data.Message ?? data.message ?? "" };
    } catch (err) { console.error("addRoom:", err); throw err; }
  },

  updateRoom: async (roomData) => {
    try {
      const { data } = await axiosInstance.put("/room/edit-room", {
        id:            roomData.id,
        name:          roomData.name,
        description:   roomData.description   || "",
        roomType:      roomData.roomType       || "",
        pricePerNight: Number(roomData.pricePerNight) || 0,
        maxGuests:     Number(roomData.maxGuests)     || 1,
        imageUrl:      roomData.imageUrl       || "",
        isAvailable:   roomData.isAvailable    ?? true,
      });
      bustCache("/room/");
      return { success: data.Success ?? data.success, message: data.Message ?? data.message ?? "" };
    } catch (err) { console.error("updateRoom:", err); throw err; }
  },

  deleteRoom: async (roomId) => {
    try {
      const { data } = await axiosInstance.delete(`/room/delete-room/${roomId}`);
      bustCache("/room/");
      return { success: data.Success ?? data.success, message: data.Message ?? data.message ?? "" };
    } catch (err) { console.error("deleteRoom:", err); throw err; }
  },
};

export default roomService;
