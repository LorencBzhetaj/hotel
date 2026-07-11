using Hotel.Modules.BookingModule.DTOs;

namespace Hotel.Modules.BookingModule.Application.Interfaces
{
    public interface IBookingService
    {
        Task<GetBookingResponse> GetBookings();
        Task<CreateBookingResponse> CreateBooking(CreateBookingRequest request);
        Task<ConfirmBookingResponse> ConfirmBooking(ConfirmBookingRequest request);
        Task<DeleteBookingResponse> DeleteBooking(int bookingId);
    }
}
