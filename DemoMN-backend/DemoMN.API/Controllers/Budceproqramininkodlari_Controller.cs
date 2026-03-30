using DemoMN.Application.Features.Budceproqramininkodlari_s.Commands.CreateBudceproqramininkodlari_;
using DemoMN.Application.Features.Budceproqramininkodlari_s.Commands.UpdateBudceproqramininkodlari_;
using DemoMN.Application.Features.Budceproqramininkodlari_s.Queries.GetBudceproqramininkodlari_ById;
using DemoMN.Application.Features.Budceproqramininkodlari_s.Queries.PaginationBudceproqramininkodlari_s;
using DemoMN.Application.Features.Budceproqramininkodlari_s.Commands.DeleteBudceproqramininkodlari_;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.Extensions.Options;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using DemoMN.API.Extensions;
using DemoMN.Application.Features.Budceproqramininkodlari_s.Commands.BulkCreateBudceproqramininkodlari_;
using DemoMN.Application.Features.Budceproqramininkodlari_s.Commands.BulkUpdateBudceproqramininkodlari_;
using DemoMN.Application.Features.Budceproqramininkodlari_s.Commands.BulkDeleteBudceproqramininkodlari_;

using DemoMN.Application.Features.Budceproqramininkodlari_s.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class Budceproqramininkodlari_Controller(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("create")]
    public async Task<IActionResult> Create(CreateBudceproqramininkodlari_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPut("update")]
    public async Task<IActionResult> Update(UpdateBudceproqramininkodlari_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpGet("get-by-id/{id:Guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await mediator.Send(new GetBudceproqramininkodlari_ByIdQuery(id));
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
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationBudceproqramininkodlari_Query(queryParams))).ToActionResult();
    [HttpDelete("delete")]
    public async Task<IActionResult> Delete(DeleteBudceproqramininkodlari_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-create")]
    public async Task<IActionResult> BulkCreate(BulkCreateBudceproqramininkodlari_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-update")]
    public async Task<IActionResult> BulkUpdate(BulkUpdateBudceproqramininkodlari_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-delete")]
    public async Task<IActionResult> BulkDelete(BulkDeleteBudceproqramininkodlari_Command command) => (await mediator.Send(command)).ToActionResult();

    // <custom-get:Budceproqramininkodlari_>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetBudceproqramininkodlari_ByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetBudceproqramininkodlari_sCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:Budceproqramininkodlari_>

}