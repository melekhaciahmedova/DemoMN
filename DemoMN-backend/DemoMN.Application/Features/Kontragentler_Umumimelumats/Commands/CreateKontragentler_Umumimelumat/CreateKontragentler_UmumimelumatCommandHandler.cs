using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.DTOs.Kontragentler_Umumimelumat;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Kontragentler_Umumimelumats.Commands.CreateKontragentler_Umumimelumat;
public sealed class CreateKontragentler_UmumimelumatCommandHandler(IKontragentler_UmumimelumatRepository repository, IMapper mapper) : IRequestHandler<CreateKontragentler_UmumimelumatCommand, Result<CreateKontragentler_UmumimelumatDto>>
{
    public async Task<Result<CreateKontragentler_UmumimelumatDto>> Handle(CreateKontragentler_UmumimelumatCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = mapper.Map<Kontragentler_Umumimelumat>(request);
            await repository.AddAsync(entity, cancellationToken);
            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<CreateKontragentler_UmumimelumatDto>.Fail("Insert failed");
            var dto = mapper.Map<CreateKontragentler_UmumimelumatDto>(entity);
            return Result<CreateKontragentler_UmumimelumatDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<CreateKontragentler_UmumimelumatDto>.Fail(e.Message);
        }
    }
}