using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Muessise_Umumimelumats.DTOs.Muessise_Umumimelumat;

namespace DemoMN.Application.Features.Muessise_Umumimelumats.Commands.DeleteMuessise_Umumimelumat;
public sealed class DeleteMuessise_UmumimelumatCommandHandler(IMuessise_UmumimelumatRepository repository) : IRequestHandler<DeleteMuessise_UmumimelumatCommand, Result<DeleteMuessise_UmumimelumatDto>>
{
    public async Task<Result<DeleteMuessise_UmumimelumatDto>> Handle(DeleteMuessise_UmumimelumatCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var deleted = await repository.DeleteAsync(request.Id, cancellationToken);
            if (!deleted)
                return Result<DeleteMuessise_UmumimelumatDto>.Fail("Muessise_Umumimelumat not found");
            return Result<DeleteMuessise_UmumimelumatDto>.Ok(new DeleteMuessise_UmumimelumatDto { Id = request.Id }, "Success");
        }
        catch (Exception e)
        {
            return Result<DeleteMuessise_UmumimelumatDto>.Fail(e.Message);
        }
    }
}