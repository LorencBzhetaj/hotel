using Microsoft.EntityFrameworkCore;
using Hotel.DataLayer;
using Hotel.Modules.BookingModule.Domain;
using Hotel.Modules.BookingModule.DTOs;

namespace Hotel.Modules.BookingModule.Infrastructure
{
    public class BookingRepository : IBookingRepository
    {
        private readonly ApplicationDbContext _context;

        public BookingRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<CreateBookingResponse> CreateBooking(CreateBookingRequest request)
        {
            try
            {
                // Validate dates if both are provided
                if (request.CheckInDate.HasValue && request.CheckOutDate.HasValue)
                {
                    if (request.CheckOutDate <= request.CheckInDate)
                        return new CreateBookingResponse { success = false, message = "Check-out date must be after check-in date." };

                    if (request.CheckInDate < DateTime.UtcNow.Date)
                        return new CreateBookingResponse { success = false, message = "Check-in date cannot be in the past." };
                }

                var roomExists = await _context.Rooms.AnyAsync(r => r.Id == request.RoomId);
                if (!roomExists)
                    return new CreateBookingResponse { success = false, message = "The selected room does not exist." };

                var newBooking = new Booking
                {
                    RoomId = request.RoomId,
                    FullName = request.FullName.Trim(),
                    Email = request.Email.Trim().ToLowerInvariant(),
                    PhoneNumber = request.PhoneNumber.Trim(),
                    Message = request.Message?.Trim(),
                    CheckInDate = request.CheckInDate,
                    CheckOutDate = request.CheckOutDate,
                    Status = "Pending",
                    CreatedAt = DateTime.UtcNow,
                };

                _context.Bookings.Add(newBooking);
                await _context.SaveChangesAsync();
                return new CreateBookingResponse { success = true, message = "Booking submitted successfully." };
            }
            catch (Exception ex)
            {
                // Log ex here in a real app; don't expose inner details
                return new CreateBookingResponse { success = false, message = "An error occurred while creating the booking. Please try again." };
            }
        }

        public async Task<GetBookingResponse> GetBookings()
        {
            try
            {
                var bookings = await _context.Bookings
                    .OrderByDescending(b => b.CreatedAt)
                    .ToListAsync();
                return new GetBookingResponse { success = true, message = "Bookings retrieved.", bookings = bookings };
            }
            catch (Exception)
            {
                return new GetBookingResponse { success = false, message = "Failed to retrieve bookings.", bookings = new() };
            }
        }

        public async Task<ConfirmBookingResponse> ConfirmBooking(ConfirmBookingRequest request)
        {
            try
            {
                var booking = await _context.Bookings.FirstOrDefaultAsync(b => b.Id == request.BookingId);
                if (booking == null)
                    return new ConfirmBookingResponse { success = false, message = "Booking not found." };

                booking.Status = request.Status;
                await _context.SaveChangesAsync();
                return new ConfirmBookingResponse { success = true, message = $"Booking status updated to '{request.Status}'." };
            }
            catch (Exception)
            {
                return new ConfirmBookingResponse { success = false, message = "Failed to update booking." };
            }
        }

        public async Task<DeleteBookingResponse> DeleteBooking(int bookingId)
        {
            try
            {
                var booking = await _context.Bookings.FirstOrDefaultAsync(b => b.Id == bookingId);
                if (booking == null)
                    return new DeleteBookingResponse { success = false, message = "Booking not found." };

                _context.Bookings.Remove(booking);
                await _context.SaveChangesAsync();
                return new DeleteBookingResponse { success = true, message = "Booking deleted." };
            }
            catch (Exception)
            {
                return new DeleteBookingResponse { success = false, message = "Failed to delete booking." };
            }
        }
    }
}
