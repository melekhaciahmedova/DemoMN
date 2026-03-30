using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.DTOs.Fealiyyetistiqameti_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Commands.CreateFealiyyetistiqameti_Esas;
public sealed class CreateFealiyyetistiqameti_EsasCommandHandler(IFealiyyetistiqameti_EsasRepository repository, IMapper mapper) : IRequestHandler<CreateFealiyyetistiqameti_EsasCommand, Result<CreateFealiyyetistiqameti_EsasDto>>
{
    public async Task<Result<CreateFealiyyetistiqameti_EsasDto>> Handle(CreateFealiyyetistiqameti_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = mapper.Map<Fealiyyetistiqameti_Esas>(request);
            await repository.AddAsync(entity, cancellationToken);
            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<CreateFealiyyetistiqameti_EsasDto>.Fail("Insert failed");
            var dto = mapper.Map<CreateFealiyyetistiqameti_EsasDto>(entity);
            return Result<CreateFealiyyetistiqameti_EsasDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<CreateFealiyyetistiqameti_EsasDto>.Fail(e.Message);
        }
    }
}