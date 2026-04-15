import { GenericResponse, GenericResponseData, UserData } from '..';

export interface SecurityAuthControllerInterface {
    generateAccessToken(): Promise<GenerateAccessTokenResponse>;
    forgetPassword(data: ForgotPasswordRequest): Promise<ForgotPasswordResponse>;
    changePassword(data: ChangePasswordRequest): Promise<ChangePasswordResponse>;
    resetPassword(data: ChangePasswordRequest): Promise<ChangePasswordResponse>;
    login(data: LoginRequest): Promise<LoginResponse>;
    logout(): Promise<LogoutResponse>;
    enterprisePolicies(): Promise<EnterprisePoliciesResponse>;
    acceptLDPD(data: AcceptPDPRequest): Promise<GenericResponse>;
    validateMFA(data: ValidateMFARequest): Promise<GenericResponse>;
    openIdLogin(data: OpenIDLoginRequest): Promise<LoginResponse>;
    generateAccessTokenSignIn(): Promise<GenerateAccessTokenResponse>;
    regenerateAuthToken(): Promise<LoginResponse>;
}

export interface SecurityAuthInterface {
    generateAccessToken(data: GenerateAccessTokenRequest, signal?: AbortSignal): Promise<GenerateAccessTokenResponse>;
    forgetPassword(data: ForgotPasswordRequest, signal?: AbortSignal): Promise<ForgotPasswordResponse>;
    changePassword(data: ChangePasswordRequest, signal?: AbortSignal): Promise<ChangePasswordResponse>;
    resetPassword(data: ChangePasswordRequest, signal?: AbortSignal): Promise<ChangePasswordResponse>;
    login(data: LoginRequest, signal?: AbortSignal): Promise<LoginResponse>;
    logout(signal?: AbortSignal): Promise<LogoutResponse>;
    enterprisePolicies(signal?: AbortSignal): Promise<EnterprisePoliciesResponse>;
    acceptLDPD(data: AcceptPDPRequest, signal?: AbortSignal): Promise<GenericResponse>;
    validateMFA(data: ValidateMFARequest, signal?: AbortSignal): Promise<GenericResponse>;
    openIdLogin(data: OpenIDLoginRequest, signal?: AbortSignal): Promise<LoginResponse>;
    regenerateAuthToken(signal?: AbortSignal): Promise<LoginResponse>;
}

export interface GenerateAccessTokenRequest {
    encryptedText: string;
}

export interface ForgotPasswordRequest {
    email: string;
}

export interface ChangePasswordRequest {
    password: string;
    temporaryPassword: string;
    userToken?: string;
}

export interface LoginRequest {
    password: string;
    temporaryPassword: string;
    userToken?: string;
}

export interface GenerateAccessTokenData {
    idAuthorization: string;
    idEnterprise: string;
    idLegacy: string;
    aesKey: string;
    tokenExpiration: string;
    createdAt: string;
    expiresAt: string;
    accessTokenExpiration: string;
}

export interface GenerateAccessTokenResponse extends GenericResponse {
    data?: GenerateAccessTokenData;
}

export interface ForgotPasswordResponse extends GenericResponse {
    data?: GenericResponseData;
}

export interface ChangePasswordResponse extends GenericResponse {
    data?: GenericResponseData;
}

export interface LoginData extends UserData {}

export interface LoginResponse extends GenericResponse {
    data?: LoginData;
}

export interface LogoutResponse extends GenericResponse {}

export interface EnterPrisePoliciesData {
    regex: any;
    label: string;
}

export interface EnterprisePoliciesResponse extends GenericResponse {
    data?: EnterPrisePoliciesData[];
}

export interface AcceptPDPRequest {
    userToken?: string;
    accept?: boolean;
}

export interface ValidateMFARequest {
    codeMFA?: string;
    userToken?: string;
}

export interface OpenIDUser {
    access_token: string;
    id_token: string;
    expires_at: number;
    profile: OpenIDProfile;
    scope: string;
    token_type: string;
    state: string;
    session_state: string;
}

export interface OpenIDProfile {
    sub: string;
    email: string;
    name: string;
}

export interface OpenIDLoginRequest {
    email: string;
}

export interface OAuthIDPExtraData {
    image: string;
    idProvider: string;
    provider: string;
}

export interface OAuthIDPData extends OAuthIDPExtraData {
    authority: string;
    client_id: string;
    redirect_uri: string;
    response_type: string;
    scope: string;
    post_logout_redirect_uri: string;
    userStore: any;
}

export interface OAuthIDPResponse extends GenericResponse {
    data: OAuthIDPResponse[];
}
