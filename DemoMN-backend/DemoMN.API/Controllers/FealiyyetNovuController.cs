using DemoMN.Application.Features.FealiyyetNovus.Queries.PaginationFealiyyetNovus;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using DemoMN.API.Extensions;

using DemoMN.Application.Features.FealiyyetNovus.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class FealiyyetNovuController(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("paging")]
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationFealiyyetNovuQuery(queryParams))).ToActionResult();

    // <custom-get:FealiyyetNovu>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetFealiyyetNovuByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetFealiyyetNovusCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:FealiyyetNovu>

}