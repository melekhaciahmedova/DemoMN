
using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using System.Collections.Generic;
using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Muessise_Umumimelumats.DTOs.Muessise_Umumimelumat;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Muessise_Umumimelumats.Commands.BulkCreateMuessise_Umumimelumat;

public sealed class BulkCreateMuessise_UmumimelumatCommandHandler(
    IMuessise_UmumimelumatRepository repository,
    IMapper mapper)
    : IRequestHandler<BulkCreateMuessise_UmumimelumatCommand, Result<int>>
{
    public async Task<Result<int>> Handle(
        BulkCreateMuessise_UmumimelumatCommand request,
        CancellationToken cancellationToken)
    {
        try
        {
            if (request.Items == null || request.Items.Count == 0)
                return Result<int>.Fail("Items is empty");

            // CreateMuessise_UmumimelumatDto -> Muessise_Umumimelumat mapping lazımdır (aşağıda profile-a əlavə edirik)
            var entities = request.Items
                .Where(x => x != null)
                .Select(x => mapper.Map<Muessise_Umumimelumat>(x))
                .ToList();

            if (entities.Count == 0)
                return Result<int>.Fail("Items is empty");

            await repository.AddRangeAsync(entities, cancellationToken);

            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<int>.Fail("Insert failed");

            return Result<int>.Ok(entities.Count, message: "Success");
        }
        catch (Exception e)
        {
            return Result<int>.Fail(e.Message);
        }
    }
}
