module.exports = (sequelize, DataTypes) => {
  const Inventory = sequelize.define(
    "Inventory",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      part_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      part_number: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true,
      },
      category: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      quantity: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      min_quantity: {
        type: DataTypes.INTEGER,
        defaultValue: 5,
      },
      max_quantity: {
        type: DataTypes.INTEGER,
        defaultValue: 100,
      },
      unit_price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      supplier: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      location: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      last_restock_date: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      tableName: "inventory",
      timestamps: true,
      underscored: true,
    },
  );

  return Inventory;
};
