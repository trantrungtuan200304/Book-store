import { IPublicUser } from '../types/user.type';
import { IRegisterUserDTO, ITokenResponse, ILoginUserDTO } from '../types/auth.type';

export interface IAuthService {
    register(registerUser: IRegisterUserDTO): Promise<IPublicUser>;
    login(loginUser: ILoginUserDTO): Promise<ITokenResponse>;
}
