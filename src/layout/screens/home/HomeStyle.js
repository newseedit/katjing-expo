export const styles = (context, common) => ({
    footer: {
        backgroundColor: context.backgroundColorComplementary,
        padding: 0,
        alignItems: "center",
    },
    copyrightPrint: {
        marginTop: 10,
        color: common.fineprint.color,
        fontSize: common.fineprint.fontSize,
        fontFamily: common.fineprint.fontFamily,
        textAlign: "center",
    },
    homeHeader: {
        fontSize: 28,
        color: "#457F24",
        marginTop: 15,
        fontFamily: "Avenir",
        textAlign: "center",
    },
    homeHeadertext: {
        fontSize: 20,
        marginTop: 5,
        marginBottom: 15,
        fontFamily: "Avenir",
        textAlign: "center",
    },
    partsContainer: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
    },
    closeHomeBtnText: {
        textAlign: "center",
        color: "#457F24",
        fontSize: 18,
        fontWeight: "bold",
        fontFamily: "Avenir",
    }
});