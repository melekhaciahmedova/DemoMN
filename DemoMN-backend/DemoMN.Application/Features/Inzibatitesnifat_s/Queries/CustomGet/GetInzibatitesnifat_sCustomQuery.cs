
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Inzibatitesnifat_s.DTOs.Inzibatitesnifat_;
        
        namespace DemoMN.Application.Features.Inzibatitesnifat_s.Queries.CustomGet;
        
        public sealed record GetInzibatitesnifat_sCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
