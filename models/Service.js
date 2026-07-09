// models/Service.js
module.exports = (sequelize, DataTypes) => {
  const Service = sequelize.define(
    "Service",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      base_price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      estimated_hours: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: true,
      },
      service_type: {
        type: DataTypes.ENUM(
          "maintenance",
          "repair",
          "inspection",
          "diagnostic",
        ),
        allowNull: true,
      },
      category: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      tableName: "services",
      timestamps: true,
      underscored: true,
    },
  );

  return Service;
};
