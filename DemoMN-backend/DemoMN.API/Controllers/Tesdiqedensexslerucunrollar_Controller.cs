using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Commands.CreateTesdiqedensexslerucunrollar_;
using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Commands.UpdateTesdiqedensexslerucunrollar_;
using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Queries.GetTesdiqedensexslerucunrollar_ById;
using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Queries.PaginationTesdiqedensexslerucunrollar_s;
using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Commands.DeleteTesdiqedensexslerucunrollar_;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.Extensions.Options;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using DemoMN.API.Extensions;
using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Commands.BulkCreateTesdiqedensexslerucunrollar_;
using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Commands.BulkUpdateTesdiqedensexslerucunrollar_;
using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Commands.BulkDeleteTesdiqedensexslerucunrollar_;

using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class Tesdiqedensexslerucunrollar_Controller(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("create")]
    public async Task<IActionResult> Create(CreateTesdiqedensexslerucunrollar_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPut("update")]
    public async Task<IActionResult> Update(UpdateTesdiqedensexslerucunrollar_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpGet("get-by-id/{id:Guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await mediator.Send(new GetTesdiqedensexslerucunrollar_ByIdQuery(id));
        return result.ToActionResult(_ =>
        {
            var serializerOptions = new JsonSerializerOptions(jsonOptions.Value.JsonSerializerOptions)
            {
                PropertyNamingPolicy = new UppercaseAcronymFirstLetterLowerNamingPolicy(),
                DictionaryKeyPolicy = new UppercaseAcronymFirstLetterLowerNamingPolicy()
            };
            return new JsonResult(result, serializerOptions);
        });
    }

    [HttpPost("paging")]
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationTesdiqedensexslerucunrollar_Query(queryParams))).ToActionResult();
    [HttpDelete("delete")]
    public async Task<IActionResult> Delete(DeleteTesdiqedensexslerucunrollar_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-create")]
    public async Task<IActionResult> BulkCreate(BulkCreateTesdiqedensexslerucunrollar_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-update")]
    public async Task<IActionResult> BulkUpdate(BulkUpdateTesdiqedensexslerucunrollar_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-delete")]
    public async Task<IActionResult> BulkDelete(BulkDeleteTesdiqedensexslerucunrollar_Command command) => (await mediator.Send(command)).ToActionResult();

    // <custom-get:Tesdiqedensexslerucunrollar_>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetTesdiqedensexslerucunrollar_ByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetTesdiqedensexslerucunrollar_sCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:Tesdiqedensexslerucunrollar_>

}