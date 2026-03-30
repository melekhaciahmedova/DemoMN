using DemoMN.Application.Features.Valyutamezenneleris.Commands.CreateValyutamezenneleri;
using DemoMN.Application.Features.Valyutamezenneleris.Commands.UpdateValyutamezenneleri;
using DemoMN.Application.Features.Valyutamezenneleris.Queries.GetValyutamezenneleriById;
using DemoMN.Application.Features.Valyutamezenneleris.Queries.PaginationValyutamezenneleris;
using DemoMN.Application.Features.Valyutamezenneleris.Commands.DeleteValyutamezenneleri;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.Extensions.Options;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using DemoMN.API.Extensions;
using DemoMN.Application.Features.Valyutamezenneleris.Commands.BulkCreateValyutamezenneleri;
using DemoMN.Application.Features.Valyutamezenneleris.Commands.BulkUpdateValyutamezenneleri;
using DemoMN.Application.Features.Valyutamezenneleris.Commands.BulkDeleteValyutamezenneleri;

using DemoMN.Application.Features.Valyutamezenneleris.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class ValyutamezenneleriController(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("create")]
    public async Task<IActionResult> Create(CreateValyutamezenneleriCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPut("update")]
    public async Task<IActionResult> Update(UpdateValyutamezenneleriCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpGet("get-by-id/{id:Guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await mediator.Send(new GetValyutamezenneleriByIdQuery(id));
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
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationValyutamezenneleriQuery(queryParams))).ToActionResult();
    [HttpDelete("delete")]
    public async Task<IActionResult> Delete(DeleteValyutamezenneleriCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-create")]
    public async Task<IActionResult> BulkCreate(BulkCreateValyutamezenneleriCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-update")]
    public async Task<IActionResult> BulkUpdate(BulkUpdateValyutamezenneleriCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-delete")]
    public async Task<IActionResult> BulkDelete(BulkDeleteValyutamezenneleriCommand command) => (await mediator.Send(command)).ToActionResult();

    // <custom-get:Valyutamezenneleri>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetValyutamezenneleriByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetValyutamezennelerisCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:Valyutamezenneleri>

}