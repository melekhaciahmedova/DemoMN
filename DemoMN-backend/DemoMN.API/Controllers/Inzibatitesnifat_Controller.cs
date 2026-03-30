using DemoMN.Application.Features.Inzibatitesnifat_s.Commands.CreateInzibatitesnifat_;
using DemoMN.Application.Features.Inzibatitesnifat_s.Commands.UpdateInzibatitesnifat_;
using DemoMN.Application.Features.Inzibatitesnifat_s.Queries.GetInzibatitesnifat_ById;
using DemoMN.Application.Features.Inzibatitesnifat_s.Queries.PaginationInzibatitesnifat_s;
using DemoMN.Application.Features.Inzibatitesnifat_s.Commands.DeleteInzibatitesnifat_;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.Extensions.Options;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using DemoMN.API.Extensions;
using DemoMN.Application.Features.Inzibatitesnifat_s.Commands.BulkCreateInzibatitesnifat_;
using DemoMN.Application.Features.Inzibatitesnifat_s.Commands.BulkUpdateInzibatitesnifat_;
using DemoMN.Application.Features.Inzibatitesnifat_s.Commands.BulkDeleteInzibatitesnifat_;

using DemoMN.Application.Features.Inzibatitesnifat_s.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class Inzibatitesnifat_Controller(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("create")]
    public async Task<IActionResult> Create(CreateInzibatitesnifat_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPut("update")]
    public async Task<IActionResult> Update(UpdateInzibatitesnifat_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpGet("get-by-id/{id:Guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await mediator.Send(new GetInzibatitesnifat_ByIdQuery(id));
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
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationInzibatitesnifat_Query(queryParams))).ToActionResult();
    [HttpDelete("delete")]
    public async Task<IActionResult> Delete(DeleteInzibatitesnifat_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-create")]
    public async Task<IActionResult> BulkCreate(BulkCreateInzibatitesnifat_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-update")]
    public async Task<IActionResult> BulkUpdate(BulkUpdateInzibatitesnifat_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-delete")]
    public async Task<IActionResult> BulkDelete(BulkDeleteInzibatitesnifat_Command command) => (await mediator.Send(command)).ToActionResult();

    // <custom-get:Inzibatitesnifat_>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetInzibatitesnifat_ByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetInzibatitesnifat_sCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:Inzibatitesnifat_>

}