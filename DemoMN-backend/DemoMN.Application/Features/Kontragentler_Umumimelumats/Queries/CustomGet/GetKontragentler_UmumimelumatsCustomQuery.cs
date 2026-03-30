
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Kontragentler_Umumimelumats.DTOs.Kontragentler_Umumimelumat;
        
        namespace DemoMN.Application.Features.Kontragentler_Umumimelumats.Queries.CustomGet;
        
        public sealed record GetKontragentler_UmumimelumatsCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
