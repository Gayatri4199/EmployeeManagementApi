using Microsoft.AspNetCore.Mvc;
using EmployeeManagement.API.Data;
using EmployeeManagement.API.Models;

namespace EmployeeManagement.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AuthController(AppDbContext context)
        {
            _context = context;
        }

        // POST: api/auth/login
        [HttpPost("login")]
        public IActionResult Login(User user)
        {
            var dbUser = _context.Users
                .FirstOrDefault(u => u.Username == user.Username
                                  && u.Password == user.Password);

            if (dbUser == null)
                return Unauthorized("Invalid username or password");

            return Ok(new { message = "Login successful" });
        }
    }
}
