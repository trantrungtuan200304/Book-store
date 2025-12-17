import { IPublicUser } from '../types/user.type';
import { IRegisterUserDTO, IAuthUser } from '../types/auth.type';

export interface IUserRepository {
    create (data: IRegisterUserDTO & { passwordHash: string }): Promise<IPublicUser>;

    findUserByEmail (email: string): Promise<IAuthUser | null>;

    isEmailExist(email: string): Promise<boolean>;

}