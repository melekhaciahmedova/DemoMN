using DemoMN.Application.Features.Novs.Queries.PaginationNovs;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using DemoMN.API.Extensions;

using DemoMN.Application.Features.Novs.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class NovController(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("paging")]
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationNovQuery(queryParams))).ToActionResult();

    // <custom-get:Nov>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetNovByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetNovsCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:Nov>

}