using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.DTOs.Catalog69c965fb035ef67479d606ca_Esas;

namespace DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Commands.DeleteCatalog69c965fb035ef67479d606ca_Esas;
public sealed class DeleteCatalog69c965fb035ef67479d606ca_EsasCommandHandler(ICatalog69c965fb035ef67479d606ca_EsasRepository repository) : IRequestHandler<DeleteCatalog69c965fb035ef67479d606ca_EsasCommand, Result<DeleteCatalog69c965fb035ef67479d606ca_EsasDto>>
{
    public async Task<Result<DeleteCatalog69c965fb035ef67479d606ca_EsasDto>> Handle(DeleteCatalog69c965fb035ef67479d606ca_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var deleted = await repository.DeleteAsync(request.Id, cancellationToken);
            if (!deleted)
                return Result<DeleteCatalog69c965fb035ef67479d606ca_EsasDto>.Fail("Catalog69c965fb035ef67479d606ca_Esas not found");
            return Result<DeleteCatalog69c965fb035ef67479d606ca_EsasDto>.Ok(new DeleteCatalog69c965fb035ef67479d606ca_EsasDto { Id = request.Id }, "Success");
        }
        catch (Exception e)
        {
            return Result<DeleteCatalog69c965fb035ef67479d606ca_EsasDto>.Fail(e.Message);
        }
    }
}