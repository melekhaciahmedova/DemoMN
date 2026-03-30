using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.DTOs.Senedlerintesdiqlenmesimarsrutu_ModalForm;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Queries.GetSenedlerintesdiqlenmesimarsrutu_ModalFormById;
public sealed class GetSenedlerintesdiqlenmesimarsrutu_ModalFormsQueryHandler(ISenedlerintesdiqlenmesimarsrutu_ModalFormRepository repository, IMapper mapper) : IRequestHandler<GetSenedlerintesdiqlenmesimarsrutu_ModalFormByIdQuery, Result<Senedlerintesdiqlenmesimarsrutu_ModalFormDto>>
{
    public async Task<Result<Senedlerintesdiqlenmesimarsrutu_ModalFormDto>> Handle(GetSenedlerintesdiqlenmesimarsrutu_ModalFormByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var item = await repository.GetByIdAsync(request.Id, ct: cancellationToken);
            if (item == null)
                return Result<Senedlerintesdiqlenmesimarsrutu_ModalFormDto>.Fail("Not found");
            return Result<Senedlerintesdiqlenmesimarsrutu_ModalFormDto>.Ok(mapper.Map<Senedlerintesdiqlenmesimarsrutu_ModalFormDto>(item));
        }
        catch (Exception e)
        {
            return Result<Senedlerintesdiqlenmesimarsrutu_ModalFormDto>.Fail(e.Message);
        }
    }
}