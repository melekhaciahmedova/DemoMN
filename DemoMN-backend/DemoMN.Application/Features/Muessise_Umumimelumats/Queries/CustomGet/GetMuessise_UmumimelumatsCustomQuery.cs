
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Muessise_Umumimelumats.DTOs.Muessise_Umumimelumat;
        
        namespace DemoMN.Application.Features.Muessise_Umumimelumats.Queries.CustomGet;
        
        public sealed record GetMuessise_UmumimelumatsCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
