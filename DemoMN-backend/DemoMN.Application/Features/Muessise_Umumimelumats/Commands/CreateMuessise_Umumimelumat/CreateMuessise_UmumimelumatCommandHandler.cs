using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Muessise_Umumimelumats.DTOs.Muessise_Umumimelumat;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Muessise_Umumimelumats.Commands.CreateMuessise_Umumimelumat;
public sealed class CreateMuessise_UmumimelumatCommandHandler(IMuessise_UmumimelumatRepository repository, IMapper mapper) : IRequestHandler<CreateMuessise_UmumimelumatCommand, Result<CreateMuessise_UmumimelumatDto>>
{
    public async Task<Result<CreateMuessise_UmumimelumatDto>> Handle(CreateMuessise_UmumimelumatCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = mapper.Map<Muessise_Umumimelumat>(request);
            await repository.AddAsync(entity, cancellationToken);
            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<CreateMuessise_UmumimelumatDto>.Fail("Insert failed");
            var dto = mapper.Map<CreateMuessise_UmumimelumatDto>(entity);
            return Result<CreateMuessise_UmumimelumatDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<CreateMuessise_UmumimelumatDto>.Fail(e.Message);
        }
    }
}