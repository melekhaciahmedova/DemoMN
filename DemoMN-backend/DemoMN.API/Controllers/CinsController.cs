using DemoMN.Application.Features.Cinses.Queries.PaginationCinses;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using DemoMN.API.Extensions;

using DemoMN.Application.Features.Cinses.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class CinsController(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("paging")]
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationCinsQuery(queryParams))).ToActionResult();

    // <custom-get:Cins>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetCinsByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetCinsesCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:Cins>

}