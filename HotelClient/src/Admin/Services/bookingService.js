import axiosInstance, { bustCache } from "../../services/axiosInstance";

const bookingService = {
  getBookings: async () => {
    try {
      const response = await axiosInstance.get("/booking/get-bookings");
      const data = response.data;
      return {
        success: data.success ?? data.Success ?? false,
        bookings: data.bookings ?? data.Bookings ?? [],
        message: data.message ?? data.Message ?? "",
      };
    } catch (err) {
      console.error("Error fetching bookings:", err);
      throw err;
    }
  },

  addBooking: async (bookingData) => {
    try {
      const payload = {
        roomId:       Number(bookingData.roomId),
        fullName:     bookingData.fullName,
        email:        bookingData.email,
        phoneNumber:  bookingData.phoneNumber,
        message:      bookingData.message || null,
        checkInDate:  bookingData.checkInDate || null,
        checkOutDate: bookingData.checkOutDate || null,
      };
      const response = await axiosInstance.post("/booking/create-booking", payload);
      const data = response.data;
      bustCache("/booking/");
      return { success: data.success ?? data.Success ?? false, message: data.message ?? data.Message ?? "" };
    } catch (err) {
      console.error("Error creating booking:", err);
      throw err;
    }
  },

  confirmBooking: async (bookingId) => {
    try {
      const response = await axiosInstance.post("/booking/confirm-booking", {
        bookingId,
        status: "Confirmed",
      });
      const data = response.data;
      bustCache("/booking/");
      return { success: data.success ?? data.Success ?? false, message: data.message ?? data.Message ?? "" };
    } catch (err) {
      console.error("Error confirming booking:", err);
      throw err;
    }
  },

  deleteBooking: async (bookingId) => {
    try {
      const response = await axiosInstance.delete(`/booking/delete-booking/${bookingId}`);
      const data = response.data;
      bustCache("/booking/");
      return { success: data.success ?? data.Success ?? false, message: data.message ?? data.Message ?? "" };
    } catch (err) {
      console.error("Error deleting booking:", err);
      throw err;
    }
  },
};

export default bookingService;
