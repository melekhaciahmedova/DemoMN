using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.DTOs.Funksionaltesnifatmaddesi_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.CreateFunksionaltesnifatmaddesi_;
public sealed class CreateFunksionaltesnifatmaddesi_CommandHandler(IFunksionaltesnifatmaddesi_Repository repository, IMapper mapper) : IRequestHandler<CreateFunksionaltesnifatmaddesi_Command, Result<CreateFunksionaltesnifatmaddesi_Dto>>
{
    public async Task<Result<CreateFunksionaltesnifatmaddesi_Dto>> Handle(CreateFunksionaltesnifatmaddesi_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = mapper.Map<Funksionaltesnifatmaddesi_>(request);
            await repository.AddAsync(entity, cancellationToken);
            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<CreateFunksionaltesnifatmaddesi_Dto>.Fail("Insert failed");
            var dto = mapper.Map<CreateFunksionaltesnifatmaddesi_Dto>(entity);
            return Result<CreateFunksionaltesnifatmaddesi_Dto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<CreateFunksionaltesnifatmaddesi_Dto>.Fail(e.Message);
        }
    }
}