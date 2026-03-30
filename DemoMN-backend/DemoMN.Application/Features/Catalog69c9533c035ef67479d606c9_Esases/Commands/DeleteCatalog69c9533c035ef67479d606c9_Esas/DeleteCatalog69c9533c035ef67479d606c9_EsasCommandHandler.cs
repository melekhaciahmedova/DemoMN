using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.DTOs.Catalog69c9533c035ef67479d606c9_Esas;

namespace DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Commands.DeleteCatalog69c9533c035ef67479d606c9_Esas;
public sealed class DeleteCatalog69c9533c035ef67479d606c9_EsasCommandHandler(ICatalog69c9533c035ef67479d606c9_EsasRepository repository) : IRequestHandler<DeleteCatalog69c9533c035ef67479d606c9_EsasCommand, Result<DeleteCatalog69c9533c035ef67479d606c9_EsasDto>>
{
    public async Task<Result<DeleteCatalog69c9533c035ef67479d606c9_EsasDto>> Handle(DeleteCatalog69c9533c035ef67479d606c9_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var deleted = await repository.DeleteAsync(request.Id, cancellationToken);
            if (!deleted)
                return Result<DeleteCatalog69c9533c035ef67479d606c9_EsasDto>.Fail("Catalog69c9533c035ef67479d606c9_Esas not found");
            return Result<DeleteCatalog69c9533c035ef67479d606c9_EsasDto>.Ok(new DeleteCatalog69c9533c035ef67479d606c9_EsasDto { Id = request.Id }, "Success");
        }
        catch (Exception e)
        {
            return Result<DeleteCatalog69c9533c035ef67479d606c9_EsasDto>.Fail(e.Message);
        }
    }
}