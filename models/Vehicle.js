module.exports = (sequelize, DataTypes) => {
  const Vehicle = sequelize.define(
    "Vehicle",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      customer_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "customers",
          key: "id",
        },
      },
      make: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      model: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      year: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          min: 1900,
          max: new Date().getFullYear() + 1,
        },
      },
      license_plate: {
        type: DataTypes.STRING(20),
        allowNull: false,
        unique: true,
      },
      vin: {
        type: DataTypes.STRING(17),
        allowNull: true,
        unique: true,
      },
      color: {
        type: DataTypes.STRING(30),
        allowNull: true,
      },
      mileage: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      engine_type: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      transmission: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      last_service_date: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      tableName: "vehicles",
      timestamps: true,
      underscored: true,
    },
  );

  return Vehicle;
};
