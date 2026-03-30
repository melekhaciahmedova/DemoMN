using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.DTOs.Muessise_Tabelimuessiseler;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.DeleteMuessise_Tabelimuessiseler;
public sealed class DeleteMuessise_TabelimuessiselerCommandHandler(IMuessise_TabelimuessiselerRepository repository) : IRequestHandler<DeleteMuessise_TabelimuessiselerCommand, Result<DeleteMuessise_TabelimuessiselerDto>>
{
    public async Task<Result<DeleteMuessise_TabelimuessiselerDto>> Handle(DeleteMuessise_TabelimuessiselerCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var deleted = await repository.DeleteAsync(request.Id, cancellationToken);
            if (!deleted)
                return Result<DeleteMuessise_TabelimuessiselerDto>.Fail("Muessise_Tabelimuessiseler not found");
            return Result<DeleteMuessise_TabelimuessiselerDto>.Ok(new DeleteMuessise_TabelimuessiselerDto { Id = request.Id }, "Success");
        }
        catch (Exception e)
        {
            return Result<DeleteMuessise_TabelimuessiselerDto>.Fail(e.Message);
        }
    }
}