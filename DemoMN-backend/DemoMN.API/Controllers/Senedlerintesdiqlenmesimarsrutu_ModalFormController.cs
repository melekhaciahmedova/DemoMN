using DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Commands.CreateSenedlerintesdiqlenmesimarsrutu_ModalForm;
using DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Commands.UpdateSenedlerintesdiqlenmesimarsrutu_ModalForm;
using DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Queries.GetSenedlerintesdiqlenmesimarsrutu_ModalFormById;
using DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Queries.PaginationSenedlerintesdiqlenmesimarsrutu_ModalForms;
using DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Commands.DeleteSenedlerintesdiqlenmesimarsrutu_ModalForm;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.Extensions.Options;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using DemoMN.API.Extensions;
using DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Commands.BulkCreateSenedlerintesdiqlenmesimarsrutu_ModalForm;
using DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Commands.BulkUpdateSenedlerintesdiqlenmesimarsrutu_ModalForm;
using DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Commands.BulkDeleteSenedlerintesdiqlenmesimarsrutu_ModalForm;

using DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class Senedlerintesdiqlenmesimarsrutu_ModalFormController(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("create")]
    public async Task<IActionResult> Create(CreateSenedlerintesdiqlenmesimarsrutu_ModalFormCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPut("update")]
    public async Task<IActionResult> Update(UpdateSenedlerintesdiqlenmesimarsrutu_ModalFormCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpGet("get-by-id/{id:Guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await mediator.Send(new GetSenedlerintesdiqlenmesimarsrutu_ModalFormByIdQuery(id));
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
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationSenedlerintesdiqlenmesimarsrutu_ModalFormQuery(queryParams))).ToActionResult();
    [HttpDelete("delete")]
    public async Task<IActionResult> Delete(DeleteSenedlerintesdiqlenmesimarsrutu_ModalFormCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-create")]
    public async Task<IActionResult> BulkCreate(BulkCreateSenedlerintesdiqlenmesimarsrutu_ModalFormCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-update")]
    public async Task<IActionResult> BulkUpdate(BulkUpdateSenedlerintesdiqlenmesimarsrutu_ModalFormCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-delete")]
    public async Task<IActionResult> BulkDelete(BulkDeleteSenedlerintesdiqlenmesimarsrutu_ModalFormCommand command) => (await mediator.Send(command)).ToActionResult();

    // <custom-get:Senedlerintesdiqlenmesimarsrutu_ModalForm>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetSenedlerintesdiqlenmesimarsrutu_ModalFormByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetSenedlerintesdiqlenmesimarsrutu_ModalFormsCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:Senedlerintesdiqlenmesimarsrutu_ModalForm>

}