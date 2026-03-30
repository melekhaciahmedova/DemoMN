using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Commands.CreateTeserrufatemeliyyatlari_Esas;
using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Commands.UpdateTeserrufatemeliyyatlari_Esas;
using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Queries.GetTeserrufatemeliyyatlari_EsasById;
using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Queries.PaginationTeserrufatemeliyyatlari_Esases;
using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Commands.DeleteTeserrufatemeliyyatlari_Esas;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.Extensions.Options;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using DemoMN.API.Extensions;
using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Commands.BulkCreateTeserrufatemeliyyatlari_Esas;
using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Commands.BulkUpdateTeserrufatemeliyyatlari_Esas;
using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Commands.BulkDeleteTeserrufatemeliyyatlari_Esas;

using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class Teserrufatemeliyyatlari_EsasController(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("create")]
    public async Task<IActionResult> Create(CreateTeserrufatemeliyyatlari_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPut("update")]
    public async Task<IActionResult> Update(UpdateTeserrufatemeliyyatlari_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpGet("get-by-id/{id:Guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await mediator.Send(new GetTeserrufatemeliyyatlari_EsasByIdQuery(id));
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
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationTeserrufatemeliyyatlari_EsasQuery(queryParams))).ToActionResult();
    [HttpDelete("delete")]
    public async Task<IActionResult> Delete(DeleteTeserrufatemeliyyatlari_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-create")]
    public async Task<IActionResult> BulkCreate(BulkCreateTeserrufatemeliyyatlari_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-update")]
    public async Task<IActionResult> BulkUpdate(BulkUpdateTeserrufatemeliyyatlari_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-delete")]
    public async Task<IActionResult> BulkDelete(BulkDeleteTeserrufatemeliyyatlari_EsasCommand command) => (await mediator.Send(command)).ToActionResult();

    // <custom-get:Teserrufatemeliyyatlari_Esas>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetTeserrufatemeliyyatlari_EsasByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetTeserrufatemeliyyatlari_EsasesCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:Teserrufatemeliyyatlari_Esas>

}