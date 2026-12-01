import User from './UserModel';
import Deck from './DeckModel';
import Tournament from './TournamentModel';
import TournamentPlayer from './TournamentPlayerModel';
import TournamentRound from './TournamentRoundModel';
import TournamentMatch from './TournamentMatchModel';
import TournamentPlayerDeck from './TournamentPlayerDeckModel';
import TournamentPlayerDeckCard from './TournamentPlayerDeckCardModel';
import DeckCard from './DeckCardModel';
import Card from './CardModel';
import CardTranslation from './CardTranslationModel';
import ArchetypeTranslation from './ArchetypeTranslationModel';
import Archetype from './ArchetypeModel';
import Era from './EraModel';
import Attribute from './AttributeModel';
import SummonMechanic from './SummonMechanicModel';
import Type from './TypeModel';
import Banlist from './BanlistModel';
import CardStatus from './CardStatusModel';
import BanlistArchetypeCard from './BanlistArchetypeCardModel';
import BanlistReason from './BanlistReasonModel';
import BanlistArchetypeCardReason from './BanlistArchetypeCardReasonModel';
import ArchetypeType from './ArchetypeTypeModel';
import ArchetypeAttribute from './ArchetypeAttributeModel';
import ArchetypeSummonMechanic from './ArchetypeSummonMechanicModel';
import Role from './RoleModel';
import UserRole from './UserRoleModel';
import WebsiteActions from './WebsiteActionsModel';
import PenaltyType from './PenaltyTypeModel';
import TournamentPlayerPenalty from './TournamentPlayerPenaltyModel';
import QuizTheme from './QuizThemeModel';
import QuizQuestion from './QuizQuestionModel';
import QuizDaily from './QuizDailyModel';
import QuizAttempt from './QuizAttemptModel';
import QuizAnswer from './QuizAnswerModel';
import QuizSeason from './QuizSeasonModel';
import QuizSeasonArchetype from './QuizSeasonArchetypeModel';
import SeasonPointAward from './SeasonPointAwardModel';
import SeasonTournamentRankSnapshot from './SeasonTournamentRankSnapshotModel';
import Medal from './MedalModel';
import UserMedal from './UserMedalModel';
import SecretCode from './SecretCodeModel';
import SecretCodeAttempt from './SecretCodeAttemptModel';

// Relations User
User.hasMany(Deck, { foreignKey: 'user_id' });
Deck.belongsTo(User, { foreignKey: 'user_id' });

// Médailles
User.hasMany(UserMedal, { foreignKey: 'user_id', as: 'medals' });
UserMedal.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Medal.hasMany(UserMedal, { foreignKey: 'medal_id', as: 'user_medals' });
UserMedal.belongsTo(Medal, { foreignKey: 'medal_id', as: 'medal' });

User.hasMany(SecretCodeAttempt, {
    foreignKey: 'user_id',
    as: 'secret_code_attempts',
});
SecretCodeAttempt.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
SecretCode.hasMany(SecretCodeAttempt, {
    foreignKey: 'secret_code_id',
    as: 'attempts',
});
SecretCodeAttempt.belongsTo(SecretCode, {
    foreignKey: 'secret_code_id',
    as: 'secret_code',
});
SecretCode.belongsTo(Medal, {
    foreignKey: 'medal_code',
    targetKey: 'code',
    as: 'medal',
    constraints: false,
});

// Relations Tournoi
Tournament.belongsTo(QuizSeason, { foreignKey: 'season_id', as: 'season' });
QuizSeason.hasMany(Tournament, { foreignKey: 'season_id', as: 'tournaments' });
QuizSeason.hasMany(SeasonPointAward, { foreignKey: 'season_id', as: 'point_awards' });
SeasonPointAward.belongsTo(QuizSeason, { foreignKey: 'season_id', as: 'season' });
SeasonPointAward.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
User.hasMany(SeasonPointAward, { foreignKey: 'user_id', as: 'season_point_awards' });
QuizSeason.hasMany(SeasonTournamentRankSnapshot, {
    foreignKey: 'season_id',
    as: 'tournament_rank_snapshots',
});
SeasonTournamentRankSnapshot.belongsTo(QuizSeason, {
    foreignKey: 'season_id',
    as: 'season',
});
SeasonTournamentRankSnapshot.belongsTo(User, {
    foreignKey: 'user_id',
    as: 'user',
});

// Pool d'archétypes jouables par saison
QuizSeason.belongsToMany(Archetype, {
    through: QuizSeasonArchetype,
    foreignKey: 'season_id',
    otherKey: 'archetype_id',
    as: 'playable_archetypes',
});
Archetype.belongsToMany(QuizSeason, {
    through: QuizSeasonArchetype,
    foreignKey: 'archetype_id',
    otherKey: 'season_id',
    as: 'playable_seasons',
});
QuizSeason.hasMany(QuizSeasonArchetype, {
    foreignKey: 'season_id',
    as: 'season_archetypes',
});
QuizSeasonArchetype.belongsTo(QuizSeason, {
    foreignKey: 'season_id',
    as: 'season',
});
QuizSeasonArchetype.belongsTo(Archetype, {
    foreignKey: 'archetype_id',
    as: 'archetype',
});
Archetype.hasMany(QuizSeasonArchetype, {
    foreignKey: 'archetype_id',
    as: 'season_archetypes',
});
User.hasMany(SeasonTournamentRankSnapshot, {
    foreignKey: 'user_id',
    as: 'season_tournament_rank_snapshots',
});

Tournament.hasMany(TournamentPlayer, { foreignKey: 'tournament_id', as: 'players' });
TournamentPlayer.belongsTo(Tournament, { foreignKey: 'tournament_id', as: 'tournament' });
TournamentPlayer.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
TournamentPlayer.belongsTo(Deck, { foreignKey: 'deck_id', as: 'deck' });
Deck.hasMany(TournamentPlayer, { foreignKey: 'deck_id', as: 'tournament_participations' });
User.hasMany(TournamentPlayer, { foreignKey: 'user_id', as: 'tournament_registrations' });

Tournament.hasMany(TournamentRound, { foreignKey: 'tournament_id', as: 'rounds' });
TournamentRound.belongsTo(Tournament, { foreignKey: 'tournament_id', as: 'tournament' });

TournamentRound.hasMany(TournamentMatch, { foreignKey: 'round_id', as: 'matches' });
TournamentMatch.belongsTo(TournamentRound, { foreignKey: 'round_id', as: 'round' });
TournamentMatch.belongsTo(Tournament, { foreignKey: 'tournament_id', as: 'tournament' });
TournamentMatch.belongsTo(TournamentPlayer, { foreignKey: 'player1_tournament_player_id', as: 'player1' });
TournamentMatch.belongsTo(TournamentPlayer, { foreignKey: 'player2_tournament_player_id', as: 'player2' });
TournamentMatch.belongsTo(TournamentPlayer, { foreignKey: 'winner_tournament_player_id', as: 'winner' });
Tournament.hasMany(TournamentMatch, { foreignKey: 'tournament_id', as: 'matches' });

// Snapshot deck (liste figée au verrouillage des inscriptions)
TournamentPlayer.hasOne(TournamentPlayerDeck, { foreignKey: 'tournament_player_id', as: 'deck_snapshot' });
TournamentPlayerDeck.belongsTo(TournamentPlayer, { foreignKey: 'tournament_player_id' });
TournamentPlayerDeck.hasMany(TournamentPlayerDeckCard, { foreignKey: 'tournament_player_deck_id', as: 'cards' });
TournamentPlayerDeckCard.belongsTo(TournamentPlayerDeck, { foreignKey: 'tournament_player_deck_id' });
TournamentPlayerDeckCard.belongsTo(Card, { foreignKey: 'card_id', as: 'card' });
TournamentPlayerDeck.belongsTo(Archetype, { foreignKey: 'archetype_id', as: 'archetype' });
TournamentPlayerDeck.belongsTo(User, { foreignKey: 'snapshot_by_user_id', as: 'snapshot_by' });
User.hasMany(TournamentPlayerDeck, { foreignKey: 'snapshot_by_user_id', as: 'snapshotted_decks' });

// Pénalités (KDE / Konami)
TournamentPlayer.hasMany(TournamentPlayerPenalty, { foreignKey: 'tournament_player_id', as: 'penalties' });
TournamentPlayerPenalty.belongsTo(TournamentPlayer, { foreignKey: 'tournament_player_id' });
TournamentPlayerPenalty.belongsTo(PenaltyType, { foreignKey: 'penalty_type_id', as: 'penalty_type' });
PenaltyType.hasMany(TournamentPlayerPenalty, { foreignKey: 'penalty_type_id' });
TournamentPlayerPenalty.belongsTo(TournamentRound, { foreignKey: 'round_id', as: 'round' });
TournamentRound.hasMany(TournamentPlayerPenalty, { foreignKey: 'round_id' });
TournamentPlayerPenalty.belongsTo(TournamentMatch, { foreignKey: 'tournament_match_id', as: 'tournament_match' });
TournamentMatch.hasMany(TournamentPlayerPenalty, { foreignKey: 'tournament_match_id' });
TournamentPlayerPenalty.belongsTo(User, { foreignKey: 'applied_by_user_id', as: 'applied_by' });
User.hasMany(TournamentPlayerPenalty, { foreignKey: 'applied_by_user_id', as: 'applied_penalties' });

// Relations Quizz
QuizTheme.hasMany(QuizQuestion, { foreignKey: 'theme_id', as: 'questions' });
QuizQuestion.belongsTo(QuizTheme, { foreignKey: 'theme_id', as: 'theme' });
QuizTheme.hasMany(QuizDaily, { foreignKey: 'theme_id', as: 'dailies' });
QuizDaily.belongsTo(QuizTheme, { foreignKey: 'theme_id', as: 'theme' });
QuizTheme.hasMany(QuizAttempt, { foreignKey: 'theme_id', as: 'attempts' });
QuizAttempt.belongsTo(QuizTheme, { foreignKey: 'theme_id', as: 'theme' });
User.hasMany(QuizAttempt, { foreignKey: 'user_id', as: 'quiz_attempts' });
QuizAttempt.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
QuizAttempt.hasMany(QuizAnswer, { foreignKey: 'attempt_id', as: 'answers' });
QuizAnswer.belongsTo(QuizAttempt, { foreignKey: 'attempt_id', as: 'attempt' });
QuizQuestion.hasMany(QuizAnswer, { foreignKey: 'question_id', as: 'answers' });
QuizAnswer.belongsTo(QuizQuestion, { foreignKey: 'question_id', as: 'question' });
QuizSeason.hasMany(QuizQuestion, { foreignKey: 'season_id', as: 'questions' });
QuizQuestion.belongsTo(QuizSeason, { foreignKey: 'season_id', as: 'season' });
QuizSeason.hasMany(QuizDaily, { foreignKey: 'season_id', as: 'dailies' });
QuizDaily.belongsTo(QuizSeason, { foreignKey: 'season_id', as: 'season' });

// Relations User-Role (Many-to-Many)
User.belongsToMany(Role, {
    through: UserRole,
    foreignKey: 'user_id',
    as: 'roles'
});
Role.belongsToMany(User, {
    through: UserRole,
    foreignKey: 'role_id',
    as: 'Users'
});

User.belongsTo(Archetype, {
    foreignKey: 'loved_archetype_id',
    as: 'loved_archetype',
});
Archetype.hasMany(User, {
    foreignKey: 'loved_archetype_id',
    as: 'fans',
});

// Relations Deck
Deck.hasMany(DeckCard, {
    foreignKey: 'deck_id',
    as: 'deck_cards'
});
Deck.belongsTo(Archetype, { foreignKey: 'archetype_id', as: 'archetype' });
Archetype.hasMany(Deck, { foreignKey: 'archetype_id' });
DeckCard.belongsTo(Deck, {
    foreignKey: 'deck_id',
    as: 'deck'
});

// Relations Card
Card.hasMany(DeckCard, {
    foreignKey: 'card_id',
    as: 'deck_cards'
});
DeckCard.belongsTo(Card, {
    foreignKey: 'card_id',
    as: 'card'
});

// Relations Archetype
Archetype.belongsTo(Era, { foreignKey: 'era_id', as: 'era' });
Era.hasMany(Archetype, { foreignKey: 'era_id' });

// Relations ArchetypeType
Type.belongsToMany(Archetype, {
    through: 'archetype_type',
    foreignKey: 'type_id',
    otherKey: 'archetype_id',
    timestamps: false,
    as: 'archetypes'
});
Archetype.belongsToMany(Type, {
    through: 'archetype_type',
    foreignKey: 'archetype_id',
    otherKey: 'type_id',
    timestamps: false,
    as: 'types'
});

// Relations ArchetypeAttribute
Attribute.belongsToMany(Archetype, {
    through: 'archetype_attribute',
    foreignKey: 'attribute_id',
    otherKey: 'archetype_id',
    timestamps: false,
    as: 'archetypes'
});
Archetype.belongsToMany(Attribute, {
    through: 'archetype_attribute',
    foreignKey: 'archetype_id',
    otherKey: 'attribute_id',
    timestamps: false,
    as: 'attributes'
});

// Relations ArchetypeSummonMechanic
SummonMechanic.belongsToMany(Archetype, {
    through: 'archetype_summonmechanic',
    foreignKey: 'summonmechanic_id',
    otherKey: 'archetype_id',
    timestamps: false,
    as: 'archetypes'
});
Archetype.belongsToMany(SummonMechanic, {
    through: 'archetype_summonmechanic',
    foreignKey: 'archetype_id',
    otherKey: 'summonmechanic_id',
    timestamps: false,
    as: 'summon_mechanics'
});

// Relations BanlistArchetypeCard
Banlist.hasMany(BanlistArchetypeCard, {
    foreignKey: 'banlist_id',
    as: 'banlist_archetype_cards'
});
BanlistArchetypeCard.belongsTo(Banlist, {
    foreignKey: 'banlist_id',
    as: 'banlist'
});

// Relations Archetype et BanlistArchetypeCard
Archetype.hasMany(BanlistArchetypeCard, {
    foreignKey: 'archetype_id',
    as: 'cards'
});
BanlistArchetypeCard.belongsTo(Archetype, {
    foreignKey: 'archetype_id',
    as: 'archetype'
});

// Relations Card et BanlistArchetypeCard
Card.hasMany(BanlistArchetypeCard, {
    foreignKey: 'card_id',
    as: 'banlist_archetype_cards'
});
BanlistArchetypeCard.belongsTo(Card, {
    foreignKey: 'card_id',
    as: 'card'
});

Card.hasMany(CardTranslation, {
    foreignKey: 'card_id',
    as: 'translations'
});
CardTranslation.belongsTo(Card, {
    foreignKey: 'card_id',
    as: 'card'
});

Archetype.hasMany(ArchetypeTranslation, {
    foreignKey: 'archetype_id',
    as: 'translations'
});
ArchetypeTranslation.belongsTo(Archetype, {
    foreignKey: 'archetype_id',
    as: 'archetype'
});

// Relations CardStatus et BanlistArchetypeCard
CardStatus.hasMany(BanlistArchetypeCard, {
    foreignKey: 'card_status_id',
    as: 'banlist_archetype_cards'
});
BanlistArchetypeCard.belongsTo(CardStatus, {
    foreignKey: 'card_status_id',
    as: 'card_status'
});

// Raisons de banlist (M2M)
BanlistArchetypeCard.belongsToMany(BanlistReason, {
    through: BanlistArchetypeCardReason,
    foreignKey: 'banlist_archetype_card_id',
    otherKey: 'banlist_reason_id',
    as: 'reasons',
});
BanlistReason.belongsToMany(BanlistArchetypeCard, {
    through: BanlistArchetypeCardReason,
    foreignKey: 'banlist_reason_id',
    otherKey: 'banlist_archetype_card_id',
    as: 'banlist_archetype_cards',
});
BanlistArchetypeCardReason.belongsTo(BanlistArchetypeCard, {
    foreignKey: 'banlist_archetype_card_id',
    as: 'banlist_archetype_card',
});
BanlistArchetypeCardReason.belongsTo(BanlistReason, {
    foreignKey: 'banlist_reason_id',
    as: 'reason',
});

export {
    User,
    Deck,
    DeckCard,
    Card,
    CardTranslation,
    ArchetypeTranslation,
    Archetype,
    Era,
    Attribute,
    SummonMechanic,
    Type,
    Banlist,
    CardStatus,
    BanlistArchetypeCard,
    BanlistReason,
    BanlistArchetypeCardReason,
    ArchetypeType,
    ArchetypeAttribute,
    ArchetypeSummonMechanic,
    Role,
    UserRole,
    WebsiteActions,
    Tournament,
    TournamentPlayer,
    TournamentPlayerDeck,
    TournamentPlayerDeckCard,
    TournamentRound,
    TournamentMatch,
    PenaltyType,
    TournamentPlayerPenalty,
    QuizTheme,
    QuizQuestion,
    QuizDaily,
    QuizAttempt,
    QuizAnswer,
    QuizSeason,
    QuizSeasonArchetype,
    SeasonPointAward,
    SeasonTournamentRankSnapshot,
    Medal,
    UserMedal,
    SecretCode,
    SecretCodeAttempt,
};
