using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.CreateFunksionaltesnifatmaddesi_;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.UpdateFunksionaltesnifatmaddesi_;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Queries.GetFunksionaltesnifatmaddesi_ById;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Queries.PaginationFunksionaltesnifatmaddesi_s;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.DeleteFunksionaltesnifatmaddesi_;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.Extensions.Options;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using DemoMN.API.Extensions;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.BulkCreateFunksionaltesnifatmaddesi_;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.BulkUpdateFunksionaltesnifatmaddesi_;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.BulkDeleteFunksionaltesnifatmaddesi_;

using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class Funksionaltesnifatmaddesi_Controller(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("create")]
    public async Task<IActionResult> Create(CreateFunksionaltesnifatmaddesi_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPut("update")]
    public async Task<IActionResult> Update(UpdateFunksionaltesnifatmaddesi_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpGet("get-by-id/{id:Guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await mediator.Send(new GetFunksionaltesnifatmaddesi_ByIdQuery(id));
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
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationFunksionaltesnifatmaddesi_Query(queryParams))).ToActionResult();
    [HttpDelete("delete")]
    public async Task<IActionResult> Delete(DeleteFunksionaltesnifatmaddesi_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-create")]
    public async Task<IActionResult> BulkCreate(BulkCreateFunksionaltesnifatmaddesi_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-update")]
    public async Task<IActionResult> BulkUpdate(BulkUpdateFunksionaltesnifatmaddesi_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-delete")]
    public async Task<IActionResult> BulkDelete(BulkDeleteFunksionaltesnifatmaddesi_Command command) => (await mediator.Send(command)).ToActionResult();

    // <custom-get:Funksionaltesnifatmaddesi_>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetFunksionaltesnifatmaddesi_ByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetFunksionaltesnifatmaddesi_sCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:Funksionaltesnifatmaddesi_>

}