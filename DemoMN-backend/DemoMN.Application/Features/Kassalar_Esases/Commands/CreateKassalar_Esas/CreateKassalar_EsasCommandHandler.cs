using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Kassalar_Esases.DTOs.Kassalar_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Kassalar_Esases.Commands.CreateKassalar_Esas;
public sealed class CreateKassalar_EsasCommandHandler(IKassalar_EsasRepository repository, IMapper mapper) : IRequestHandler<CreateKassalar_EsasCommand, Result<CreateKassalar_EsasDto>>
{
    public async Task<Result<CreateKassalar_EsasDto>> Handle(CreateKassalar_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = mapper.Map<Kassalar_Esas>(request);
            await repository.AddAsync(entity, cancellationToken);
            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<CreateKassalar_EsasDto>.Fail("Insert failed");
            var dto = mapper.Map<CreateKassalar_EsasDto>(entity);
            return Result<CreateKassalar_EsasDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<CreateKassalar_EsasDto>.Fail(e.Message);
        }
    }
}