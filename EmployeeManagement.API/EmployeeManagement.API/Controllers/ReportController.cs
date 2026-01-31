using Microsoft.AspNetCore.Mvc;
using EmployeeManagement.API.Data;

namespace EmployeeManagement.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ReportController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ReportController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/report/employees
        [HttpGet("employees")]
        public IActionResult EmployeeReport()
        {
            var data = _context.Employees
                .Select(e => new {
                    e.FullName,
                    e.Email,
                    e.Salary
                }).ToList();

            return Ok(data);
        }

        // GET: api/report/attendance
        [HttpGet("attendance")]
        public IActionResult AttendanceReport()
        {
            var data = _context.Attendances
                .GroupBy(a => a.Status)
                .Select(g => new {
                    Status = g.Key,
                    Count = g.Count()
                });

            return Ok(data);
        }
    }
}
