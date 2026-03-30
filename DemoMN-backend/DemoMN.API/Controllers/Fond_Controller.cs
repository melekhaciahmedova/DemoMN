using DemoMN.Application.Features.Fond_s.Commands.CreateFond_;
using DemoMN.Application.Features.Fond_s.Commands.UpdateFond_;
using DemoMN.Application.Features.Fond_s.Queries.GetFond_ById;
using DemoMN.Application.Features.Fond_s.Queries.PaginationFond_s;
using DemoMN.Application.Features.Fond_s.Commands.DeleteFond_;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.Extensions.Options;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using DemoMN.API.Extensions;
using DemoMN.Application.Features.Fond_s.Commands.BulkCreateFond_;
using DemoMN.Application.Features.Fond_s.Commands.BulkUpdateFond_;
using DemoMN.Application.Features.Fond_s.Commands.BulkDeleteFond_;

using DemoMN.Application.Features.Fond_s.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class Fond_Controller(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("create")]
    public async Task<IActionResult> Create(CreateFond_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPut("update")]
    public async Task<IActionResult> Update(UpdateFond_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpGet("get-by-id/{id:Guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await mediator.Send(new GetFond_ByIdQuery(id));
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
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationFond_Query(queryParams))).ToActionResult();
    [HttpDelete("delete")]
    public async Task<IActionResult> Delete(DeleteFond_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-create")]
    public async Task<IActionResult> BulkCreate(BulkCreateFond_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-update")]
    public async Task<IActionResult> BulkUpdate(BulkUpdateFond_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-delete")]
    public async Task<IActionResult> BulkDelete(BulkDeleteFond_Command command) => (await mediator.Send(command)).ToActionResult();

    // <custom-get:Fond_>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetFond_ByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetFond_sCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:Fond_>

}