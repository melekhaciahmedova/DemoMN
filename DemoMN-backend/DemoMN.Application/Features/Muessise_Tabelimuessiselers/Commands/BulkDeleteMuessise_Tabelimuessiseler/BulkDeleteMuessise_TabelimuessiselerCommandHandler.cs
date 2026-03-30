using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.BulkDeleteMuessise_Tabelimuessiseler;

public sealed class BulkDeleteMuessise_TabelimuessiselerCommandHandler(
    IMuessise_TabelimuessiselerRepository repository)
    : IRequestHandler<BulkDeleteMuessise_TabelimuessiselerCommand, Result<int>>
{
    public async Task<Result<int>> Handle(
        BulkDeleteMuessise_TabelimuessiselerCommand request,
        CancellationToken cancellationToken)
    {
        try
        {
            if (request.Ids == null || request.Ids.Count == 0)
                return Result<int>.Fail("Ids is empty");

            var ids = request.Ids
    .Distinct()
    .ToList();

if (ids.Count == 0)
    return Result<int>.Fail("Ids is empty");

            var affected = await repository.BulkDeleteAsync(ids, cancellationToken);

            if (affected <= 0)
                return Result<int>.Fail("No records deleted");

            return Result<int>.Ok(affected, message: "Success");
        }
        catch (Exception e)
        {
            return Result<int>.Fail(e.Message);
        }
    }
}