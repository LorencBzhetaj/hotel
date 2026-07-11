using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Hotel.Modules.BookingModule.Application.Interfaces;
using Hotel.Modules.BookingModule.DTOs;

namespace Hotel.Modules.BookingModule.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BookingController : ControllerBase
    {
        private readonly IBookingService _bookingService;

        public BookingController(IBookingService bookingService)
        {
            _bookingService = bookingService;
        }

        // Public — rate-limited to 10 requests per IP per hour
        [HttpPost("create-booking")]
        [EnableRateLimiting("booking")]
        public async Task<IActionResult> CreateBooking([FromBody] CreateBookingRequest request)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            var response = await _bookingService.CreateBooking(request);
            return Ok(response);
        }

        // Public — returns booked room IDs for a date range (no PII exposed)
        [HttpGet("booked-rooms")]
        public async Task<IActionResult> GetBookedRooms([FromQuery] DateTime checkIn, [FromQuery] DateTime checkOut)
        {
            if (checkOut <= checkIn)
                return BadRequest(new { message = "Check-out must be after check-in." });

            var response = await _bookingService.GetBookings();
            if (!response.success) return StatusCode(500);

            var bookedRoomIds = response.bookings
                .Where(b =>
                    b.Status != "Cancelled" &&
                    b.CheckInDate.HasValue &&
                    b.CheckOutDate.HasValue &&
                    b.CheckInDate < checkOut &&
                    b.CheckOutDate > checkIn)
                .Select(b => b.RoomId)
                .Distinct()
                .ToList();

            return Ok(new { success = true, bookedRoomIds });
        }

        // Admin-only
        [Authorize]
        [HttpGet("get-bookings")]
        public async Task<IActionResult> GetBookings()
        {
            var response = await _bookingService.GetBookings();
            return Ok(response);
        }

        [Authorize]
        [HttpPost("confirm-booking")]
        public async Task<IActionResult> ConfirmBooking([FromBody] ConfirmBookingRequest request)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var allowed = new[] { "Confirmed", "Pending", "Cancelled" };
            if (!allowed.Contains(request.Status))
                return BadRequest(new { message = "Invalid status value." });

            var response = await _bookingService.ConfirmBooking(request);
            return Ok(response);
        }

        [Authorize]
        [HttpDelete("delete-booking/{bookingId:int}")]
        public async Task<IActionResult> DeleteBooking(int bookingId)
        {
            if (bookingId <= 0) return BadRequest(new { message = "Invalid booking ID." });
            var response = await _bookingService.DeleteBooking(bookingId);
            return Ok(response);
        }
    }
}
