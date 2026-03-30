
using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using System.Collections.Generic;
using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.DTOs.Kontragentler_Umumimelumat;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Kontragentler_Umumimelumats.Commands.BulkCreateKontragentler_Umumimelumat;

public sealed class BulkCreateKontragentler_UmumimelumatCommandHandler(
    IKontragentler_UmumimelumatRepository repository,
    IMapper mapper)
    : IRequestHandler<BulkCreateKontragentler_UmumimelumatCommand, Result<int>>
{
    public async Task<Result<int>> Handle(
        BulkCreateKontragentler_UmumimelumatCommand request,
        CancellationToken cancellationToken)
    {
        try
        {
            if (request.Items == null || request.Items.Count == 0)
                return Result<int>.Fail("Items is empty");

            // CreateKontragentler_UmumimelumatDto -> Kontragentler_Umumimelumat mapping lazımdır (aşağıda profile-a əlavə edirik)
            var entities = request.Items
                .Where(x => x != null)
                .Select(x => mapper.Map<Kontragentler_Umumimelumat>(x))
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
