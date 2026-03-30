using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.DTOs.Senedlerintesdiqlenmesimarsrutu_ModalForm;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Commands.CreateSenedlerintesdiqlenmesimarsrutu_ModalForm;
public sealed class CreateSenedlerintesdiqlenmesimarsrutu_ModalFormCommandHandler(ISenedlerintesdiqlenmesimarsrutu_ModalFormRepository repository, IMapper mapper) : IRequestHandler<CreateSenedlerintesdiqlenmesimarsrutu_ModalFormCommand, Result<CreateSenedlerintesdiqlenmesimarsrutu_ModalFormDto>>
{
    public async Task<Result<CreateSenedlerintesdiqlenmesimarsrutu_ModalFormDto>> Handle(CreateSenedlerintesdiqlenmesimarsrutu_ModalFormCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = mapper.Map<Senedlerintesdiqlenmesimarsrutu_ModalForm>(request);
            await repository.AddAsync(entity, cancellationToken);
            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<CreateSenedlerintesdiqlenmesimarsrutu_ModalFormDto>.Fail("Insert failed");
            var dto = mapper.Map<CreateSenedlerintesdiqlenmesimarsrutu_ModalFormDto>(entity);
            return Result<CreateSenedlerintesdiqlenmesimarsrutu_ModalFormDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<CreateSenedlerintesdiqlenmesimarsrutu_ModalFormDto>.Fail(e.Message);
        }
    }
}