using Hotel.Modules.BookingModule.DTOs;

namespace Hotel.Modules.BookingModule.Domain
{
    public interface IBookingRepository
    {
        Task<GetBookingResponse> GetBookings();
        Task<CreateBookingResponse> CreateBooking(CreateBookingRequest request);
        Task<ConfirmBookingResponse> ConfirmBooking(ConfirmBookingRequest request);
        Task<DeleteBookingResponse> DeleteBooking(int bookingId);
    }
}
