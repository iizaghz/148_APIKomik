module.exports = (sequelize, DataTypes) => {
    const Genre = sequelize.define("Genre", {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      genre: {
        type: DataTypes.STRING,
        allowNull: false
      }
    });
  
    Genre.associate = (models) => {
      Genre.hasMany(models.Komik, {
        foreignKey: "genreId"
      });
    };
  
    return Genre;
  };