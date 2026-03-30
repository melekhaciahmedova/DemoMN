using DemoMN.Application.Features.Vezifeler_Esases.Commands.CreateVezifeler_Esas;
using DemoMN.Application.Features.Vezifeler_Esases.Commands.UpdateVezifeler_Esas;
using DemoMN.Application.Features.Vezifeler_Esases.Queries.GetVezifeler_EsasById;
using DemoMN.Application.Features.Vezifeler_Esases.Queries.PaginationVezifeler_Esases;
using DemoMN.Application.Features.Vezifeler_Esases.Commands.DeleteVezifeler_Esas;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.Extensions.Options;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using DemoMN.API.Extensions;
using DemoMN.Application.Features.Vezifeler_Esases.Commands.BulkCreateVezifeler_Esas;
using DemoMN.Application.Features.Vezifeler_Esases.Commands.BulkUpdateVezifeler_Esas;
using DemoMN.Application.Features.Vezifeler_Esases.Commands.BulkDeleteVezifeler_Esas;

using DemoMN.Application.Features.Vezifeler_Esases.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class Vezifeler_EsasController(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("create")]
    public async Task<IActionResult> Create(CreateVezifeler_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPut("update")]
    public async Task<IActionResult> Update(UpdateVezifeler_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpGet("get-by-id/{id:Guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await mediator.Send(new GetVezifeler_EsasByIdQuery(id));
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
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationVezifeler_EsasQuery(queryParams))).ToActionResult();
    [HttpDelete("delete")]
    public async Task<IActionResult> Delete(DeleteVezifeler_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-create")]
    public async Task<IActionResult> BulkCreate(BulkCreateVezifeler_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-update")]
    public async Task<IActionResult> BulkUpdate(BulkUpdateVezifeler_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-delete")]
    public async Task<IActionResult> BulkDelete(BulkDeleteVezifeler_EsasCommand command) => (await mediator.Send(command)).ToActionResult();

    // <custom-get:Vezifeler_Esas>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetVezifeler_EsasByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetVezifeler_EsasesCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:Vezifeler_Esas>

}