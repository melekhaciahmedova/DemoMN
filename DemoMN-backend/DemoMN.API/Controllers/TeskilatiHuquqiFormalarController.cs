using DemoMN.Application.Features.TeskilatiHuquqiFormalars.Queries.PaginationTeskilatiHuquqiFormalars;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using DemoMN.API.Extensions;

using DemoMN.Application.Features.TeskilatiHuquqiFormalars.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class TeskilatiHuquqiFormalarController(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("paging")]
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationTeskilatiHuquqiFormalarQuery(queryParams))).ToActionResult();

    // <custom-get:TeskilatiHuquqiFormalar>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetTeskilatiHuquqiFormalarByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetTeskilatiHuquqiFormalarsCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:TeskilatiHuquqiFormalar>

}