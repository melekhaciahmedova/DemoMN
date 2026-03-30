using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Vezifeler_Esases.DTOs.Vezifeler_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Vezifeler_Esases.Commands.CreateVezifeler_Esas;
public sealed class CreateVezifeler_EsasCommandHandler(IVezifeler_EsasRepository repository, IMapper mapper) : IRequestHandler<CreateVezifeler_EsasCommand, Result<CreateVezifeler_EsasDto>>
{
    public async Task<Result<CreateVezifeler_EsasDto>> Handle(CreateVezifeler_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = mapper.Map<Vezifeler_Esas>(request);
            await repository.AddAsync(entity, cancellationToken);
            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<CreateVezifeler_EsasDto>.Fail("Insert failed");
            var dto = mapper.Map<CreateVezifeler_EsasDto>(entity);
            return Result<CreateVezifeler_EsasDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<CreateVezifeler_EsasDto>.Fail(e.Message);
        }
    }
}