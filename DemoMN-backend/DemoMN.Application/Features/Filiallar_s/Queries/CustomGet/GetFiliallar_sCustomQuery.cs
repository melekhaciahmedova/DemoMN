
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Filiallar_s.DTOs.Filiallar_;
        
        namespace DemoMN.Application.Features.Filiallar_s.Queries.CustomGet;
        
        public sealed record GetFiliallar_sCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
