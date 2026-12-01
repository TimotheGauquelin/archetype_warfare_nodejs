import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/Sequelize';

interface SecretCodeAttemptAttributes {
    id: number;
    user_id: string;
    attempt_date: string;
    success: boolean;
    secret_code_id: number | null;
    created_at?: Date;
}

interface SecretCodeAttemptCreationAttributes
    extends Optional<
        SecretCodeAttemptAttributes,
        'id' | 'success' | 'secret_code_id' | 'created_at'
    > {}

class SecretCodeAttempt
    extends Model<SecretCodeAttemptAttributes, SecretCodeAttemptCreationAttributes>
    implements SecretCodeAttemptAttributes
{
    declare id: number;
    declare user_id: string;
    declare attempt_date: string;
    declare success: boolean;
    declare secret_code_id: number | null;
    declare created_at?: Date;
}

SecretCodeAttempt.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        user_id: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        attempt_date: {
            type: DataTypes.DATEONLY,
            allowNull: false,
        },
        success: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false,
        },
        secret_code_id: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        created_at: {
            type: DataTypes.DATE,
            allowNull: true,
            defaultValue: DataTypes.NOW,
        },
    },
    {
        sequelize,
        modelName: 'SecretCodeAttempt',
        tableName: 'secret_code_attempt',
        timestamps: false,
    }
);

export default SecretCodeAttempt;
