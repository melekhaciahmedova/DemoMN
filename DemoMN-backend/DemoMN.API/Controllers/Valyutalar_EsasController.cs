using DemoMN.Application.Features.Valyutalar_Esases.Commands.CreateValyutalar_Esas;
using DemoMN.Application.Features.Valyutalar_Esases.Commands.UpdateValyutalar_Esas;
using DemoMN.Application.Features.Valyutalar_Esases.Queries.GetValyutalar_EsasById;
using DemoMN.Application.Features.Valyutalar_Esases.Queries.PaginationValyutalar_Esases;
using DemoMN.Application.Features.Valyutalar_Esases.Commands.DeleteValyutalar_Esas;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.Extensions.Options;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using DemoMN.API.Extensions;
using DemoMN.Application.Features.Valyutalar_Esases.Commands.BulkCreateValyutalar_Esas;
using DemoMN.Application.Features.Valyutalar_Esases.Commands.BulkUpdateValyutalar_Esas;
using DemoMN.Application.Features.Valyutalar_Esases.Commands.BulkDeleteValyutalar_Esas;

using DemoMN.Application.Features.Valyutalar_Esases.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class Valyutalar_EsasController(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("create")]
    public async Task<IActionResult> Create(CreateValyutalar_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPut("update")]
    public async Task<IActionResult> Update(UpdateValyutalar_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpGet("get-by-id/{id:Guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await mediator.Send(new GetValyutalar_EsasByIdQuery(id));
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
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationValyutalar_EsasQuery(queryParams))).ToActionResult();
    [HttpDelete("delete")]
    public async Task<IActionResult> Delete(DeleteValyutalar_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-create")]
    public async Task<IActionResult> BulkCreate(BulkCreateValyutalar_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-update")]
    public async Task<IActionResult> BulkUpdate(BulkUpdateValyutalar_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-delete")]
    public async Task<IActionResult> BulkDelete(BulkDeleteValyutalar_EsasCommand command) => (await mediator.Send(command)).ToActionResult();

    // <custom-get:Valyutalar_Esas>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetValyutalar_EsasByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetValyutalar_EsasesCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:Valyutalar_Esas>

}