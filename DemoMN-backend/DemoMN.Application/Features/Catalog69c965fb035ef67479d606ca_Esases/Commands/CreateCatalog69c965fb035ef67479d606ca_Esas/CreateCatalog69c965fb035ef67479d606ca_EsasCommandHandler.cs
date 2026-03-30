using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.DTOs.Catalog69c965fb035ef67479d606ca_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Commands.CreateCatalog69c965fb035ef67479d606ca_Esas;
public sealed class CreateCatalog69c965fb035ef67479d606ca_EsasCommandHandler(ICatalog69c965fb035ef67479d606ca_EsasRepository repository, IMapper mapper) : IRequestHandler<CreateCatalog69c965fb035ef67479d606ca_EsasCommand, Result<CreateCatalog69c965fb035ef67479d606ca_EsasDto>>
{
    public async Task<Result<CreateCatalog69c965fb035ef67479d606ca_EsasDto>> Handle(CreateCatalog69c965fb035ef67479d606ca_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = mapper.Map<Catalog69c965fb035ef67479d606ca_Esas>(request);
            await repository.AddAsync(entity, cancellationToken);
            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<CreateCatalog69c965fb035ef67479d606ca_EsasDto>.Fail("Insert failed");
            var dto = mapper.Map<CreateCatalog69c965fb035ef67479d606ca_EsasDto>(entity);
            return Result<CreateCatalog69c965fb035ef67479d606ca_EsasDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<CreateCatalog69c965fb035ef67479d606ca_EsasDto>.Fail(e.Message);
        }
    }
}