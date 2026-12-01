import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/Sequelize';

export type SecretCodeKind = 'liberation' | 'secret';

interface SecretCodeAttributes {
    id: number;
    code_normalized: string;
    message_fr: string;
    message_en: string;
    medal_code: string;
    kind: SecretCodeKind | string;
    active: boolean;
    starts_at: Date | null;
    ends_at: Date | null;
    created_at?: Date;
    updated_at?: Date;
}

interface SecretCodeCreationAttributes
    extends Optional<
        SecretCodeAttributes,
        | 'id'
        | 'kind'
        | 'active'
        | 'starts_at'
        | 'ends_at'
        | 'created_at'
        | 'updated_at'
    > {}

class SecretCode
    extends Model<SecretCodeAttributes, SecretCodeCreationAttributes>
    implements SecretCodeAttributes
{
    declare id: number;
    declare code_normalized: string;
    declare message_fr: string;
    declare message_en: string;
    declare medal_code: string;
    declare kind: SecretCodeKind | string;
    declare active: boolean;
    declare starts_at: Date | null;
    declare ends_at: Date | null;
    declare created_at?: Date;
    declare updated_at?: Date;
}

SecretCode.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        code_normalized: {
            type: DataTypes.STRING(120),
            allowNull: false,
            unique: true,
        },
        message_fr: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        message_en: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        medal_code: {
            type: DataTypes.STRING(80),
            allowNull: false,
        },
        kind: {
            type: DataTypes.STRING(20),
            allowNull: false,
            defaultValue: 'secret',
        },
        active: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true,
        },
        starts_at: {
            type: DataTypes.DATE,
            allowNull: true,
        },
        ends_at: {
            type: DataTypes.DATE,
            allowNull: true,
        },
        created_at: {
            type: DataTypes.DATE,
            allowNull: true,
            defaultValue: DataTypes.NOW,
        },
        updated_at: {
            type: DataTypes.DATE,
            allowNull: true,
            defaultValue: DataTypes.NOW,
        },
    },
    {
        sequelize,
        modelName: 'SecretCode',
        tableName: 'secret_code',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at',
    }
);

export default SecretCode;
