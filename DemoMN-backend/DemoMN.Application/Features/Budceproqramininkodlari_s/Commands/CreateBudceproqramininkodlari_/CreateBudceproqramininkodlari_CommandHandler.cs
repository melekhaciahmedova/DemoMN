using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Budceproqramininkodlari_s.DTOs.Budceproqramininkodlari_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Budceproqramininkodlari_s.Commands.CreateBudceproqramininkodlari_;
public sealed class CreateBudceproqramininkodlari_CommandHandler(IBudceproqramininkodlari_Repository repository, IMapper mapper) : IRequestHandler<CreateBudceproqramininkodlari_Command, Result<CreateBudceproqramininkodlari_Dto>>
{
    public async Task<Result<CreateBudceproqramininkodlari_Dto>> Handle(CreateBudceproqramininkodlari_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = mapper.Map<Budceproqramininkodlari_>(request);
            await repository.AddAsync(entity, cancellationToken);
            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<CreateBudceproqramininkodlari_Dto>.Fail("Insert failed");
            var dto = mapper.Map<CreateBudceproqramininkodlari_Dto>(entity);
            return Result<CreateBudceproqramininkodlari_Dto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<CreateBudceproqramininkodlari_Dto>.Fail(e.Message);
        }
    }
}