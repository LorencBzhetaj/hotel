using Hotel.Modules.BookingModule.Application.Interfaces;
using Hotel.Modules.BookingModule.Domain;
using Hotel.Modules.BookingModule.DTOs;

namespace Hotel.Modules.BookingModule.Application.Services
{
    public class BookingService : IBookingService
    {
        private readonly IBookingRepository _bookingRepository;

        public BookingService(IBookingRepository bookingRepository)
        {
            _bookingRepository = bookingRepository;
        }

        public async Task<GetBookingResponse> GetBookings()
        {
            return await _bookingRepository.GetBookings();
        }

        public async Task<CreateBookingResponse> CreateBooking(CreateBookingRequest request)
        {
            return await _bookingRepository.CreateBooking(request);
        }

        public async Task<ConfirmBookingResponse> ConfirmBooking(ConfirmBookingRequest request)
        {
            return await _bookingRepository.ConfirmBooking(request);
        }

        public async Task<DeleteBookingResponse> DeleteBooking(int bookingId)
        {
            return await _bookingRepository.DeleteBooking(bookingId);
        }
    }
}
