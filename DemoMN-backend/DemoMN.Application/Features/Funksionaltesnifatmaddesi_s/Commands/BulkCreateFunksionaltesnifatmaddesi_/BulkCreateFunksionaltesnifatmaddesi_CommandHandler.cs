
using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using System.Collections.Generic;
using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.DTOs.Funksionaltesnifatmaddesi_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.BulkCreateFunksionaltesnifatmaddesi_;

public sealed class BulkCreateFunksionaltesnifatmaddesi_CommandHandler(
    IFunksionaltesnifatmaddesi_Repository repository,
    IMapper mapper)
    : IRequestHandler<BulkCreateFunksionaltesnifatmaddesi_Command, Result<int>>
{
    public async Task<Result<int>> Handle(
        BulkCreateFunksionaltesnifatmaddesi_Command request,
        CancellationToken cancellationToken)
    {
        try
        {
            if (request.Items == null || request.Items.Count == 0)
                return Result<int>.Fail("Items is empty");

            // CreateFunksionaltesnifatmaddesi_Dto -> Funksionaltesnifatmaddesi_ mapping lazımdır (aşağıda profile-a əlavə edirik)
            var entities = request.Items
                .Where(x => x != null)
                .Select(x => mapper.Map<Funksionaltesnifatmaddesi_>(x))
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
