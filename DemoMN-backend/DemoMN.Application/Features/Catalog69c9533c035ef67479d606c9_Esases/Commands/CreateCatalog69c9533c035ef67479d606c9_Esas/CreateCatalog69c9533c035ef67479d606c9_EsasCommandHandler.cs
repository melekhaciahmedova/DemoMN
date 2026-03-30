using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.DTOs.Catalog69c9533c035ef67479d606c9_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Commands.CreateCatalog69c9533c035ef67479d606c9_Esas;
public sealed class CreateCatalog69c9533c035ef67479d606c9_EsasCommandHandler(ICatalog69c9533c035ef67479d606c9_EsasRepository repository, IMapper mapper) : IRequestHandler<CreateCatalog69c9533c035ef67479d606c9_EsasCommand, Result<CreateCatalog69c9533c035ef67479d606c9_EsasDto>>
{
    public async Task<Result<CreateCatalog69c9533c035ef67479d606c9_EsasDto>> Handle(CreateCatalog69c9533c035ef67479d606c9_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = mapper.Map<Catalog69c9533c035ef67479d606c9_Esas>(request);
            await repository.AddAsync(entity, cancellationToken);
            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<CreateCatalog69c9533c035ef67479d606c9_EsasDto>.Fail("Insert failed");
            var dto = mapper.Map<CreateCatalog69c9533c035ef67479d606c9_EsasDto>(entity);
            return Result<CreateCatalog69c9533c035ef67479d606c9_EsasDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<CreateCatalog69c9533c035ef67479d606c9_EsasDto>.Fail(e.Message);
        }
    }
}